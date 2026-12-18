import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xshumrb2z.css';
import '../../css/o/oymndpbkv.css';
import '../../css/q/q4fh43jrp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xshumrb2z"/><path class="oymndpbkv"/><path class="q4fh43jrp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ice-cream"} {...others} />);
}

export default Component;
