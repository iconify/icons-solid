import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xa9efg17u.css';
import '../../css/k/k_nehcccl.css';
import '../../css/n/n06qb2s5d.css';
import '../../css/p/pgjdutbsx.css';
import '../../css/b/buc_47wyu.css';
import '../../css/m/m_ednubfs.css';
import '../../css/w/wvvixwb8m.css';
import '../../css/j/jmro34w7e.css';
import '../../css/x/x7ivwybsx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xa9efg17u"/><path class="k_nehcccl"/><path class="n06qb2s5d"/><path class="pgjdutbsx"/><path class="buc_47wyu"/><path class="m_ednubfs"/><path class="wvvixwb8m"/><path class="jmro34w7e"/><path class="x7ivwybsx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wand-rays"} {...others} />);
}

export default Component;
