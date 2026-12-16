import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/z-3jkee3e.css';
import '../../css/b/b6ap4rn8h.css';
import '../../css/v/v58g2cc3j.css';
import '../../css/z/zc30igcwu.css';
import '../../css/o/orz1mjbka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="z-3jkee3e"/><path class="b6ap4rn8h wm-shadow"/><path class="v58g2cc3j"/><path class="zc30igcwu"/><path class="orz1mjbka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:caravan-engrave"} {...others} />);
}

export default Component;
