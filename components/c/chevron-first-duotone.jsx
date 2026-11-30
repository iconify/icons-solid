import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ukrravb2e.css';
import '../../css/g/g-jw2hixq.css';
import '../../css/a/a9ntfqbwx.css';
import '../../css/c/chfexdi1f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ukrravb2e"/><path class="g-jw2hixq"/><path class="a9ntfqbwx"/><path class="chfexdi1f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chevron-first-duotone"} {...others} />);
}

export default Component;
