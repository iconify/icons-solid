import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/v/vvx5l5bez.css';
import '../../css/b/b4njj10-f.css';
import '../../css/c/chqmcgefu.css';
import '../../css/u/uo1vpob4j.css';
import '../../css/s/sa1q8ye8b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="vvx5l5bez"/><path class="b4njj10-f"/><path class="chqmcgefu"/><path class="uo1vpob4j"/><path class="sa1q8ye8b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wallet-search"} {...others} />);
}

export default Component;
