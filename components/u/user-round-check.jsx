import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zbllo_b-z.css';
import '../../css/l/lq8mimuuf.css';
import '../../css/z/zc1ezubjm.css';
import '../../css/f/fhjeu0b0c.css';
import '../../css/n/n-n_4-1eq.css';
import '../../css/c/cigxsiqdi.css';
import '../../css/n/nfj7f6khw.css';
import '../../css/g/gu-ar-6yp.css';
import '../../css/z/zse52levb.css';
import '../../css/i/iaygymbpz.css';
import '../../css/v/v7xsi5bwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k zbllo_b-z"/><path class="lq8mimuuf wm-k"/><path class="wm-k zc1ezubjm"/><path class="fhjeu0b0c wm-shine"/><path class="n-n_4-1eq wm-k"/><path class="cigxsiqdi wm-k"/><path class="nfj7f6khw wm-k"/><path class="gu-ar-6yp wm-shine"/><path class="wm-s zse52levb"/><path class="iaygymbpz wm-s"/><path class="v7xsi5bwk wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:user-round-check"} {...others} />);
}

export default Component;
