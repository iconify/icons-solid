import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fymr9xb2k.css';
import '../../css/z/z8wo54bvc.css';
import '../../css/a/ath3mslsd.css';
import '../../css/e/evlxolrfz.css';
import '../../css/h/hy6v1qb9s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fymr9xb2k"/><path class="z8wo54bvc"/><path class="ath3mslsd"/><path class="evlxolrfz"/><path class="hy6v1qb9s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:delivery-truck-clock"} {...others} />);
}

export default Component;
