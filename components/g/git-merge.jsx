import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k-mte-bfx.css';
import '../../css/g/gq0a75eah.css';
import '../../css/u/umq1zubnb.css';
import '../../css/e/eoij-duni.css';
import '../../css/h/h1nk_-bnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k-mte-bfx"/><path class="gq0a75eah"/><path class="umq1zubnb"/><path class="eoij-duni"/><path class="h1nk_-bnw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-merge"} {...others} />);
}

export default Component;
