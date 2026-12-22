import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/swlbakb5m.css';
import '../../css/g/gbksyu8yr.css';
import '../../css/y/ycsmsgb1r.css';
import '../../css/o/om2syvbhh.css';
import '../../css/w/wgaauec1e.css';
import '../../css/g/gmzzv3bad.css';
import '../../css/k/kf4wvjbfy.css';
import '../../css/u/u-1oo8bxq.css';
import '../../css/q/q2arxfbml.css';
import '../../css/a/a0j87-bam.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="swlbakb5m"/><path class="gbksyu8yr"/><path class="ycsmsgb1r"/><path class="om2syvbhh"/><path class="wgaauec1e"/><path class="gmzzv3bad"/><path class="kf4wvjbfy"/><path class="u-1oo8bxq"/><path class="q2arxfbml"/><path class="a0j87-bam"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cable"} {...others} />);
}

export default Component;
