import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l00t7ubkv.css';
import '../../css/z/zzg33acgs.css';
import '../../css/a/anyy2wbgo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="l00t7ubkv"/><circle class="zzg33acgs"/><circle class="anyy2wbgo"/><line x1="19.5" x2="19.5" y1="6.75" y2="11.25"/><line x1="3.25" x2="5.75" y1="16" y2="16"/><line x1="8.25" x2="10.75" y1="16" y2="16"/><line x1="13.25" x2="15.75" y1="16" y2="16"/><line x1="18.25" x2="20.75" y1="16" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pin-code"} {...others} />);
}

export default Component;
