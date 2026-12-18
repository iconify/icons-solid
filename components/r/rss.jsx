import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pt-h2tx4u.css';
import '../../css/e/e40qhdb0j.css';
import '../../css/g/gpxdmfbec.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pt-h2tx4u"/><path class="e40qhdb0j"/><path class="gpxdmfbec"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:rss"} {...others} />);
}

export default Component;
