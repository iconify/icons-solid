import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h4u3tekvp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h4u3tekvp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:persons-holding-hands"} {...others} />);
}

export default Component;
