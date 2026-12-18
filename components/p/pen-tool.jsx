import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pwcaz7elx.css';
import '../../css/i/iuc8o-b8u.css';
import '../../css/j/jnp1gs9bf.css';
import '../../css/e/eehpvfb8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="pwcaz7elx"/><path class="iuc8o-b8u"/><path class="jnp1gs9bf"/><path class="eehpvfb8y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pen-tool"} {...others} />);
}

export default Component;
