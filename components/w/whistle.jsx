import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gaf_wspwm.css';
import '../../css/q/qv4qtrbzp.css';
import '../../css/p/pj2vubbpm.css';
import '../../css/l/ln3d8h3fc.css';
import '../../css/i/iu6rnzbsp.css';
import '../../css/j/jgzbvdb6c.css';
import '../../css/n/nsaweebrh.css';
import '../../css/l/l-i9uzbml.css';
import '../../css/y/yshtd2bcj.css';
import '../../css/g/g2u1flbpp.css';
import '../../css/k/kulamxifr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="gaf_wspwm wm-a"/><path class="qv4qtrbzp wm-a"/><path class="pj2vubbpm wm-a"/><path class="ln3d8h3fc wm-k"/><path class="iu6rnzbsp wm-k"/><path class="jgzbvdb6c wm-k"/><path class="nsaweebrh wm-k"/><path class="l-i9uzbml wm-shine"/><path class="wm-a yshtd2bcj"/><path class="g2u1flbpp wm-a"/><path class="kulamxifr wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:whistle"} {...others} />);
}

export default Component;
