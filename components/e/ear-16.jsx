import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j8lsd0bfa.css';
import '../../css/d/d_qng1z0y.css';

const viewBox = {"width":16,"height":16};
const content = `<path class="j8lsd0bfa"/><path clip-rule="evenodd" class="d_qng1z0y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qlementine-icons:ear-16"} {...others} />);
}

export default Component;
