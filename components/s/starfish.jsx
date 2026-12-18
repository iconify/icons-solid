import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uju5anb5n.css';
import '../../css/e/elz73cb1w.css';
import '../../css/s/ss67n0b6b.css';
import '../../css/s/smu6s2bdw.css';
import '../../css/s/sjbq7w0fx.css';
import '../../css/k/kjgvajb9x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uju5anb5n"/><circle class="elz73cb1w"/><circle class="ss67n0b6b"/><circle class="smu6s2bdw"/><circle class="sjbq7w0fx"/><circle class="kjgvajb9x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:starfish"} {...others} />);
}

export default Component;
