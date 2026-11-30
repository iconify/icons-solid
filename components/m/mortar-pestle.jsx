import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/a/ajy055b4i.css';
import '../../css/i/in-w9b36d.css';
import '../../css/e/eifv9qxuj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGzLQIlbbG" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ajy055b4i"/></mask></defs><g mask="url(#SVGzLQIlbbG)"><path class="in-w9b36d"/></g><path class="eifv9qxuj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mortar-pestle"} {...others} />);
}

export default Component;
