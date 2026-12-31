import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/e/et9jo4i1e.css';
import '../../css/d/d3gelibxa.css';
import '../../css/r/rp5ps0bds.css';
import '../../css/a/af0wt8c9k.css';
import '../../css/n/n_v2qrbrd.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="et9jo4i1e"/><path class="d3gelibxa"/><circle class="rp5ps0bds"/><circle class="af0wt8c9k"/><circle class="n_v2qrbrd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:jp-13"} {...others} />);
}

export default Component;
