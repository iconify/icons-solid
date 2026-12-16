import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/e5o-5eeiz.css';
import '../../css/f/ft_0hxjwr.css';
import '../../css/d/dgd9e8tei.css';
import '../../css/m/mhmobsbbz.css';
import '../../css/t/tbfj0_bit.css';
import '../../css/b/biom-sbfs.css';
import '../../css/j/jpcacdc5n.css';
import '../../css/k/kb3-r5bvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="e5o-5eeiz"/><path class="ft_0hxjwr wm-s"/><path class="dgd9e8tei"/><path class="mhmobsbbz wm-shine"/><path class="tbfj0_bit wm-k"/><path class="biom-sbfs wm-s"/><path class="jpcacdc5n"/><path class="kb3-r5bvs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:user-key"} {...others} />);
}

export default Component;
