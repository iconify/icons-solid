import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xtubx6bqr.css';
import '../../css/t/ttyk1-d0c.css';
import '../../css/a/ar6c47b9l.css';
import '../../css/v/vmnd_bbvy.css';
import '../../css/d/dtsvbpfwf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xtubx6bqr"/><circle class="ttyk1-d0c"/><circle class="ar6c47b9l"/><circle class="vmnd_bbvy"/><rect class="dtsvbpfwf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:merry-go-round"} {...others} />);
}

export default Component;
