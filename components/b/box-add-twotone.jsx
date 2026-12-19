import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iznzvcbem.css';
import '../../css/o/o6t0kpbfn.css';
import '../../css/a/ar6ifvlte.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/s/s30ep7boz.css';
import '../../css/a/adm5quhcn.css';
import '../../css/m/mvuku6hby.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iznzvcbem"/><path class="o6t0kpbfn"/><path class="ar6ifvlte"/><g class="n52mgrb1s"><path class="s30ep7boz"/><path class="adm5quhcn"/><path class="mvuku6hby"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-add-twotone"} {...others} />);
}

export default Component;
