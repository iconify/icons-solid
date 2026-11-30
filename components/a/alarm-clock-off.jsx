import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/i/it1waibck.css';
import '../../css/b/bzvhs8b-c.css';
import '../../css/l/l3tjf9b3h.css';
import '../../css/o/o363vxf8k.css';
import '../../css/s/sb7tpzrkx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGiTB5jeUo" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="it1waibck"/></mask></defs><g mask="url(#SVGiTB5jeUo)"><path class="bzvhs8b-c"/></g><g mask="url(#SVGiTB5jeUo)"><path class="l3tjf9b3h"/></g><g mask="url(#SVGiTB5jeUo)"><path class="o363vxf8k"/></g><path class="sb7tpzrkx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:alarm-clock-off"} {...others} />);
}

export default Component;
