import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d4vlqgo6m.css';
import '../../css/m/mazv81bdt.css';
import '../../css/h/hgbp8lbqj.css';
import '../../css/y/yxzi1rbfz.css';
import '../../css/t/ts9917nkq.css';
import '../../css/n/nbtikjb_e.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="d4vlqgo6m"/><path class="mazv81bdt"/><g class="hgbp8lbqj"><path class="yxzi1rbfz"/><path class="ts9917nkq"/><path class="nbtikjb_e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:nf-1x1"} {...others} />);
}

export default Component;
