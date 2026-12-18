import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mmrrwwbft.css';
import '../../css/x/xe7cy4b4f.css';
import '../../css/g/g_5rxpbif.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="mmrrwwbft"/><path class="xe7cy4b4f"/><line x1="9.5" x2="20.5" y1="8" y2="5"/><path class="g_5rxpbif"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:staple-gun"} {...others} />);
}

export default Component;
