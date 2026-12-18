import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_9fv4bkv.css';
import '../../css/r/rda7zfqdc.css';
import '../../css/n/nbxv73-5j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h_9fv4bkv"/><line x1="17.25" x2="20.25" y1="5.5" y2="5.5"/><line x1="18.25" x2="18.75" y1="10" y2="18.5"/><circle class="rda7zfqdc"/><circle class="nbxv73-5j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:moped"} {...others} />);
}

export default Component;
