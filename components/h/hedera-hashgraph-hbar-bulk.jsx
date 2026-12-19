import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pkgdwacbb.css';
import '../../css/l/l6m47rb1a.css';
import '../../css/a/angkrgbjb.css';
import '../../css/s/sy3_l6blq.css';
import '../../css/j/j-mlb3y4j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="pkgdwacbb"/><path class="l6m47rb1a"/><path class="angkrgbjb"/><path class="sy3_l6blq"/><path class="j-mlb3y4j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hedera-hashgraph-hbar-bulk"} {...others} />);
}

export default Component;
