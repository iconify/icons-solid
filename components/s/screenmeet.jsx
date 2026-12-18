import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hnh8ub0vq.css';
import '../../css/j/j1p8z-cgx.css';
import '../../css/h/h3lev5bfh.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="hnh8ub0vq"/><path class="j1p8z-cgx"/><path class="h3lev5bfh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:screenmeet"} {...others} />);
}

export default Component;
