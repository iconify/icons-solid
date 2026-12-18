import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xzywekv8o.css';
import '../../css/b/b20yu3bdd.css';
import '../../css/v/va-g7nbbv.css';
import '../../css/d/d39cx59hv.css';
import '../../css/u/urcq6ybwe.css';
import '../../css/b/bbk3tl_kn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="xzywekv8o"/><path class="b20yu3bdd"/><circle class="va-g7nbbv"/><path class="d39cx59hv"/><circle class="urcq6ybwe"/><path class="bbk3tl_kn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:family-tree"} {...others} />);
}

export default Component;
