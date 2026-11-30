import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/swh7grb4c.css';
import '../../css/z/zn1e3wbmn.css';
import '../../css/z/zfw9i4bqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="swh7grb4c"/><path class="zn1e3wbmn"/><path class="zfw9i4bqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hand-tap"} {...others} />);
}

export default Component;
