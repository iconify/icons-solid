import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zo0n-0bxn.css';
import '../../css/g/g7sft971f.css';
import '../../css/z/zf86vz5le.css';
import '../../css/j/ja18cpn4o.css';
import '../../css/v/vfz8dlpdv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zo0n-0bxn"/><path class="g7sft971f"/><path class="zf86vz5le"/><path class="ja18cpn4o"/><path class="vfz8dlpdv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:battery"} {...others} />);
}

export default Component;
