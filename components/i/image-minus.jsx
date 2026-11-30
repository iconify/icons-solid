import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/scwabhiqc.css';
import '../../css/e/evcazmbzf.css';
import '../../css/c/cjeufchxw.css';
import '../../css/y/y9snn4bxc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="scwabhiqc"/><path class="evcazmbzf"/><path class="cjeufchxw"/><path class="y9snn4bxc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-minus"} {...others} />);
}

export default Component;
