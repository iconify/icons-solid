import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u-kfg9muy.css';
import '../../css/r/r3m8dta_z.css';
import '../../css/f/fyhrnbgdw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u-kfg9muy"/><path class="r3m8dta_z"/><circle class="fyhrnbgdw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:unicorn"} {...others} />);
}

export default Component;
