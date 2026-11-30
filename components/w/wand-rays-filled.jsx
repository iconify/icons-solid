import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/x/xa9efg17u.css';
import '../../css/k/k_nehcccl.css';
import '../../css/n/n06qb2s5d.css';
import '../../css/p/pgjdutbsx.css';
import '../../css/b/buc_47wyu.css';
import '../../css/m/m_ednubfs.css';
import '../../css/w/wvvixwb8m.css';
import '../../css/j/jmro34w7e.css';
import '../../css/x/x7ivwybsx.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGeZfKScNk" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xa9efg17u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k_nehcccl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n06qb2s5d"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pgjdutbsx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="buc_47wyu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m_ednubfs"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wvvixwb8m"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jmro34w7e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x7ivwybsx"/></g></mask><rect mask="url(#SVGeZfKScNk)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wand-rays-filled"} {...others} />);
}

export default Component;
