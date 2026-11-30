import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t12dm92uu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t12dm92uu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:elasticsearch-logo"} {...others} />);
}

export default Component;
