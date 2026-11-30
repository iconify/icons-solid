import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/g/gf7k8xb-j.css';
import '../../css/n/nd9vm3bbc.css';
import '../../css/u/uiw6a6nzz.css';
import '../../css/b/bsvv9kb2l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGQkLjKefT" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="gf7k8xb-j"/></mask></defs><g mask="url(#SVGQkLjKefT)"><path class="nd9vm3bbc"/></g><g mask="url(#SVGQkLjKefT)"><path class="uiw6a6nzz"/></g><path class="bsvv9kb2l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:turtle"} {...others} />);
}

export default Component;
