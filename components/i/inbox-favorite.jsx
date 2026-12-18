import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/b/b0fbupqrb.css';
import '../../css/l/lv2rg8xpj.css';
import '../../css/n/n9mvhhbjy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="b0fbupqrb"/><path class="lv2rg8xpj"/><path class="n9mvhhbjy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:inbox-favorite"} {...others} />);
}

export default Component;
