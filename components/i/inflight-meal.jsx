import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4v88cc0u.css';
import '../../css/s/s91ytm1_b.css';
import '../../css/v/vwjrfbc_w.css';
import '../../css/v/vq1hx4tul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="t4v88cc0u"/><circle class="s91ytm1_b"/><circle class="vwjrfbc_w"/><rect class="vq1hx4tul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:inflight-meal"} {...others} />);
}

export default Component;
