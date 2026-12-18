import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xbm3e4abu.css';
import '../../css/z/z8wo54bvc.css';
import '../../css/a/ath3mslsd.css';
import '../../css/y/ya3fkfb5o.css';
import '../../css/t/twdw27bca.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xbm3e4abu"/><path class="z8wo54bvc"/><path class="ath3mslsd"/><path class="ya3fkfb5o"/><path class="twdw27bca"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:delivery-truck-remove"} {...others} />);
}

export default Component;
