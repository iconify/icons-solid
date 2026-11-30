import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fibhxj9er.css';
import '../../css/k/kw29svb9d.css';
import '../../css/h/ho7gn8bad.css';
import '../../css/a/ac74i7b1i.css';
import '../../css/p/pr_sh2lqz.css';
import '../../css/r/rrcig9b7s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fibhxj9er"/><path class="kw29svb9d"/><path class="ho7gn8bad"/><path class="ac74i7b1i"/><path class="kw29svb9d"/><path class="pr_sh2lqz"/><path class="rrcig9b7s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:monitor-speaker-duotone"} {...others} />);
}

export default Component;
