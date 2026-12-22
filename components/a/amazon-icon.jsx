import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r9kpd9bpg.css';
import '../../css/x/xexm4xb3x.css';

const viewBox = {"width":1024,"height":1024};
const content = `<circle class="r9kpd9bpg"/><path class="xexm4xb3x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:amazon-icon"} {...others} />);
}

export default Component;
