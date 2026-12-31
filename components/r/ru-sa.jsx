import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/e/er099gbue.css';
import '../../css/o/ogydr213b.css';
import '../../css/c/c3jpjnb5z.css';
import '../../css/g/gn7ptfb-i.css';
import '../../css/o/odejm0b4p.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="er099gbue"/><path class="ogydr213b"/><path class="c3jpjnb5z"/><path class="gn7ptfb-i"/><circle class="odejm0b4p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:ru-sa"} {...others} />);
}

export default Component;
