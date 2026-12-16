import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pglzmnv1o.css';
import '../../css/v/v38s3hbjr.css';
import '../../css/s/sx7aj1c-k.css';
import '../../css/w/wnetzibxt.css';
import '../../css/r/r1ntu-bgh.css';
import '../../css/f/f9ek2-orz.css';
import '../../css/d/d696hcezk.css';
import '../../css/w/wkamjos4q.css';
import '../../css/e/elvag50my.css';
import '../../css/w/wa2tq1boz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pglzmnv1o wm-shadow"/><path class="v38s3hbjr wm-k"/><path class="sx7aj1c-k wm-k"/><path class="wm-k wnetzibxt"/><path class="r1ntu-bgh wm-k"/><path class="f9ek2-orz wm-k"/><path class="d696hcezk wm-shine"/><path class="wkamjos4q wm-a"/><path class="elvag50my wm-a"/><path class="wa2tq1boz wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:hand-helping"} {...others} />);
}

export default Component;
