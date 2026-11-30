import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gczym9egt.css';
import '../../css/k/kfjoj9bfo.css';
import '../../css/g/gq6fnjbuw.css';
import '../../css/i/i6tgaob8g.css';
import '../../css/l/ltw0lve4p.css';
import '../../css/s/ssxxvubxy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGqXn9udIl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gczym9egt"/><path class="kfjoj9bfo"/></mask><g mask="url(#SVGqXn9udIl)"><path class="gq6fnjbuw"/></g><path class="i6tgaob8g"/><path class="ltw0lve4p"/><path class="ssxxvubxy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:credit-card-x-filled"} {...others} />);
}

export default Component;
