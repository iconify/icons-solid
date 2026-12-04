import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bdf85bz_m.css';
import '../../css/p/pyg7mm2_j.css';
import '../../css/h/hk99wqa9p.css';
import '../../css/u/ubfq9xa6v.css';

const viewBox = {"width":175.59,"height":73.84};
const content = `<path class="bdf85bz_m"/><path class="pyg7mm2_j"/><path class="hk99wqa9p"/><path class="ubfq9xa6v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:seoul-broadcasting-system"} {...others} />);
}

export default Component;
