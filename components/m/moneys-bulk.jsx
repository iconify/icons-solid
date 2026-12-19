import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lhroqbh6x.css';
import '../../css/b/bi162cbwy.css';
import '../../css/f/flcylnlrt.css';
import '../../css/b/b8_dvd1ch.css';
import '../../css/h/h_0ylzoos.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lhroqbh6x"/><path class="bi162cbwy"/><path class="flcylnlrt"/><path class="b8_dvd1ch"/><path class="h_0ylzoos"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:moneys-bulk"} {...others} />);
}

export default Component;
