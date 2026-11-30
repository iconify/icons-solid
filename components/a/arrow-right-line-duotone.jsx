import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a3nbpubpw.css';
import '../../css/j/jh6cbgv_w.css';
import '../../css/c/c1-33bchf.css';
import '../../css/m/mqzza6b1l.css';
import '../../css/d/das20s2ez.css';
import '../../css/x/xao2ebc6f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="a3nbpubpw"/><path class="jh6cbgv_w"/><path class="c1-33bchf"/><path class="mqzza6b1l"/><path class="das20s2ez"/><path class="xao2ebc6f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-right-line-duotone"} {...others} />);
}

export default Component;
