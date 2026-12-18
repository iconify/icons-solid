import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l67ypjbpo.css';
import '../../css/c/cptp2wbzn.css';
import '../../css/m/mqhng1xqf.css';
import '../../css/s/s6c3d3bib.css';
import '../../css/z/z0syp_b5r.css';
import '../../css/k/k9192-bjv.css';
import '../../css/e/e6vbjoboe.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l67ypjbpo"/><path class="cptp2wbzn"/><path class="mqhng1xqf"/><path class="s6c3d3bib"/><path class="z0syp_b5r"/><path class="k9192-bjv"/><path class="e6vbjoboe"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:cloud-rain-solid"} {...others} />);
}

export default Component;
