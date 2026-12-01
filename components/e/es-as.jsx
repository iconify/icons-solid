import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/t/ti4p-uk6o.css';
import '../../css/g/gdxa1ebon.css';
import '../../css/m/m5ryqu17t.css';
import '../../css/s/sb13qpbnz.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="ti4p-uk6o"/><path class="gdxa1ebon"/><circle class="m5ryqu17t"/><circle class="sb13qpbnz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:es-as"} {...others} />);
}

export default Component;
