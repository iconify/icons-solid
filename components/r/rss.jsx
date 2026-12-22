import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kl11pccpw.css';
import '../../css/v/vz749dblp.css';
import '../../css/i/i4j9_ac1k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="kl11pccpw"/><path class="vz749dblp"/><path class="i4j9_ac1k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:rss"} {...others} />);
}

export default Component;
