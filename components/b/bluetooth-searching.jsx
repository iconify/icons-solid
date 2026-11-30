import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/auujndddq.css';
import '../../css/u/u7o82fdst.css';
import '../../css/l/lqdiz9buf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="auujndddq"/><path class="u7o82fdst"/><path class="lqdiz9buf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bluetooth-searching"} {...others} />);
}

export default Component;
