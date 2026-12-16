import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hkq0mxb2z.css';
import '../../css/q/qbknfqbkf.css';
import '../../css/i/i2atomrai.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hkq0mxb2z wm-a"/><path class="qbknfqbkf wm-a"/><path class="i2atomrai wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:square-split-horizontal"} {...others} />);
}

export default Component;
