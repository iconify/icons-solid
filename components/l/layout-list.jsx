import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/un_oyeblc.css';
import '../../css/s/sw82-ob5m.css';
import '../../css/l/l12_cmb5r.css';
import '../../css/m/moswa5b4z.css';
import '../../css/o/opj8ir5sb.css';
import '../../css/b/bvpe1-nac.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="un_oyeblc"/><path class="sw82-ob5m"/><path class="l12_cmb5r"/><path class="moswa5b4z"/><path class="opj8ir5sb"/><path class="bvpe1-nac"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layout-list"} {...others} />);
}

export default Component;
