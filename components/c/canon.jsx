import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/adovspbal.css';
import '../../css/b/bc379ebwa.css';
import '../../css/x/xgbft6b0a.css';

const viewBox = {"width":1000.04,"height":209.153};
const content = `<g class="adovspbal"><path class="bc379ebwa"/><path class="xgbft6b0a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:canon"} {...others} />);
}

export default Component;
