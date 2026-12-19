import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i0tnbwlot.css';
import '../../css/y/y6duu-blk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i0tnbwlot"/><path class="y6duu-blk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:polkadot-dot"} {...others} />);
}

export default Component;
