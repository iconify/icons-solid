import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/afmpz2blu.css';
import '../../css/e/e6rbn3bdd.css';
import '../../css/n/n6wyu0tms.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="afmpz2blu"/><circle class="e6rbn3bdd"/><path class="n6wyu0tms"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:seahorse"} {...others} />);
}

export default Component;
