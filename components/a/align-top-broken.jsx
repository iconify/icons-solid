import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wdptm8grc.css';
import '../../css/a/apokosb3f.css';
import '../../css/k/kco8n2b0o.css';
import '../../css/x/xcoxr1bib.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wdptm8grc"/><path class="apokosb3f"/><path class="kco8n2b0o"/><path class="xcoxr1bib"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-top-broken"} {...others} />);
}

export default Component;
