import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c1hqe7bxo.css';
import '../../css/k/kvg1a644v.css';
import '../../css/o/oibw2mwlq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="c1hqe7bxo"/><path class="kvg1a644v wm-k"/><path class="oibw2mwlq wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:crutch-sketch"} {...others} />);
}

export default Component;
