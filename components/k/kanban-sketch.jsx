import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/kwnllx_tb.css';
import '../../css/p/pocq2zo9t.css';
import '../../css/d/dcc_asbph.css';
import '../../css/c/c5vwprbpz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="kwnllx_tb wm-a"/><path class="pocq2zo9t wm-k"/><path class="dcc_asbph wm-a"/><path class="c5vwprbpz wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:kanban-sketch"} {...others} />);
}

export default Component;
