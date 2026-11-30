import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/phb1hukoe.css';
import '../../css/i/iej7ewb-l.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/o/o-slvjo4a.css';
import '../../css/w/w97cc63vc.css';
import '../../css/d/d4y4xhb5i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="phb1hukoe"/><path class="iej7ewb-l"/><path class="fqc6w8b5l"/><path class="o-slvjo4a"/><path class="w97cc63vc"/><path class="d4y4xhb5i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layers-plus-filled"} {...others} />);
}

export default Component;
