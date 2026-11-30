import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/i/i2zkt_46j.css';
import '../../css/j/j5cam9rqy.css';
import '../../css/i/ikuv_j-oo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGYdgiAb2Y" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="i2zkt_46j"/></mask></defs><g mask="url(#SVGYdgiAb2Y)"><path class="j5cam9rqy"/></g><path class="ikuv_j-oo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-output"} {...others} />);
}

export default Component;
