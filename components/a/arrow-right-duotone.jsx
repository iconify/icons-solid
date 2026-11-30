import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qw6e6ib0y.css';
import '../../css/m/mo0zoenwe.css';
import '../../css/u/u6ihbtsvt.css';
import '../../css/b/bh4ej1bsv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qw6e6ib0y"/><path class="mo0zoenwe"/><path class="u6ihbtsvt"/><path class="bh4ej1bsv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-right-duotone"} {...others} />);
}

export default Component;
